// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__setup = ($scope) => _attr($scope["#x-row/0"], "data-id", $scope["#LoopKey"]);
const $for_content__$params = ($scope, item) => _attr($scope["#x-row/0"], "label", item?.label);
const $for = /*@__PURE__*/ _for_of("#text/0", "<x-row></x-row>", " ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
