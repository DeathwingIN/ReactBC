page 50101 "POS Interface"
{
    PageType = Card;
    ApplicationArea = All;
    UsageCategory = Tasks;
    Caption = 'POS';

    layout
    {
        area(Content)
        {
            usercontrol(POS; "POS Control Addin")
            {
                ApplicationArea = All;

                trigger ControlAddInReady()
                var
                    Customer: Record Customer;
                begin
                    if Customer.FindFirst() then
                        CurrPage.POS.init('{"customerNo":"' + Customer."No." + '"}');

                    LoadItemsFromBC();
                end;

                trigger OnCreateSalesOrder(CartJson: Text)
                var
                    SalesHeader: Record "Sales Header";
                    SalesLine: Record "Sales Line";
                    JObject: JsonObject;
                    JToken: JsonToken;
                    JArray: JsonArray;
                    LineToken: JsonToken;
                    ItemToken: JsonToken;
                    QtyToken: JsonToken;
                    CustNoToken: JsonToken;
                    LineItem: JsonObject;
                    i: Integer;
                begin
                    if not JObject.ReadFrom(CartJson) then exit;

                    JObject.Get('customerNo', CustNoToken);

                    SalesHeader.Init();
                    SalesHeader."Document Type" := SalesHeader."Document Type"::Order;
                    SalesHeader.Insert(true);
                    SalesHeader.Validate("Sell-to Customer No.", CustNoToken.AsValue().AsText());
                    SalesHeader.Modify();

                    JObject.Get('lines', JToken);
                    JArray := JToken.AsArray();

                    foreach LineToken in JArray do begin
                        LineItem := LineToken.AsObject();
                        LineItem.Get('itemId', ItemToken);
                        LineItem.Get('quantity', QtyToken);

                        SalesLine.Init();
                        SalesLine."Document Type" := SalesHeader."Document Type";
                        SalesLine."Document No." := SalesHeader."No.";
                        SalesLine."Line No." := SalesLine."Line No." + 10000;
                        SalesLine.Insert(true);
                        SalesLine.Validate(Type, SalesLine.Type::Item);
                        SalesLine.Validate("No.", ItemToken.AsValue().AsText());
                        SalesLine.Validate(Quantity, QtyToken.AsValue().AsDecimal());
                        SalesLine.Modify();
                    end;

                    Message('Order %1 created successfully!', SalesHeader."No.");
                end;
            }
        }
    }

    local procedure LoadItemsFromBC()
    var
        Item: Record Item;
        TenantMedia: Record "Tenant Media";
        Base64Convert: Codeunit "Base64 Convert";
        InStr: InStream;
        Base64String: Text;
        JArray: JsonArray;
        JItem: JsonObject;
        ItemsJson: Text;
    begin
        Item.SetRange(Blocked, false);
        if Item.FindSet() then begin
            repeat
                Clear(JItem);
                JItem.Add('id', Item."No.");
                JItem.Add('name', Item.Description);
                JItem.Add('price', Item."Unit Price");

                Base64String := '';
                // MediaSet fields do not need CalcFields like Blob FlowFields do
                if Item.Picture.Count > 0 then
                    if TenantMedia.Get(Item.Picture.Item(1)) then begin
                        TenantMedia.CalcFields(Content);
                        if TenantMedia.Content.HasValue then begin
                            TenantMedia.Content.CreateInStream(InStr);
                            Base64String := 'data:' + TenantMedia."Mime Type" + ';base64,' + Base64Convert.ToBase64(InStr);
                        end;
                    end;

                if Base64String <> '' then
                    JItem.Add('imageUrl', Base64String)
                else
                    JItem.Add('imageUrl', '');

                JArray.Add(JItem);
            until (Item.Next() = 0) or (JArray.Count() >= 30);
        end;

        JArray.WriteTo(ItemsJson);
        CurrPage.POS.loadItems(ItemsJson);
    end;
}
