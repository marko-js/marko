// template.marko
const $Row_content__walks = " D l";
const $Row_content__template = "<p> </p>";
const $template = "<!><!><output><!> <!></output>";
const $walks = "b%bD%c%l";
const $Row_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#p/0"], "click", function() {
	$scope.pick($scope.item_id);
}));
const $Row_content__setup = $Row_content__setup__script;
const $Row_content__item_text = ($scope, item_text) => _text($scope["#text/1"], item_text);
const $Row_content__tag_input_item = ($scope, item) => {
	$Row_content__item_id($scope, item?.id);
	$Row_content__item_text($scope, item?.text);
};
const $Row_content__tag_input_pick = /*@__PURE__*/ _const("pick");
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => {
	$Row_content__tag_input_item($scope, $temp.item);
	$Row_content__tag_input_pick($scope, $temp.pick);
};
const $Row_content__item_id = /*@__PURE__*/ _const("item_id");
const $for_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#4", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $Row_content__tag_input_pick($scope["#childScope/0"], $pick($scope)), 8));
const $for_content__setup = ($scope) => {
	$for_content__input_label._($scope);
	$Row_content__setup($scope["#childScope/0"]);
};
const $for_content__$params = ($scope, item) => $Row_content__tag_input_item($scope["#childScope/0"], item);
const $picked = _let("picked/7", ($scope) => _text($scope["#text/2"], $scope.picked));
function $setup($scope) {
	$picked($scope, "");
}
const $for = /*@__PURE__*/ _for_of("#text/0", $Row_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks), $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/1"], $scope.input_label);
	$for_content__input_label($scope);
});
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_label($scope, input.label);
};
const $pick = ($scope) => (id) => {
	$picked($scope._, id + $scope._.input_label);
};
_resumed[_filled_id("__tests__/template.marko/fn/$pick#0 ^input_label")] = $pick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
