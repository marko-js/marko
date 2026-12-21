// tags/styled.marko
const $template$1 = "<style>.late { color: red }</style>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input_nonce = ($scope, input_nonce) => _attr($scope["#style/0"], "nonce", input_nonce);
const $input$1 = ($scope, input) => $input_nonce($scope, input.nonce);
var styled_default = /*@__PURE__*/ _template("__tests__/tags/styled.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__setup__$global_cspNonce = /*@__PURE__*/ _fill_global_for("__tests__/template.marko/global/$global_cspNonce#1", "#text/0", ($scope) => $input_nonce($scope["#childScope/0"], $scope.$global.cspNonce), "cspNonce");
const $for_content__setup = $for_content__setup__$global_cspNonce;
const $for = /*@__PURE__*/ _for_of("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $for_content__setup);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
