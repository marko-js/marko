// template.marko
const $template = "<ul></ul><button> </button>";
const $walks = " b D l";
const $for_content__item_attrs__script = _script("__tests__/template.marko/effect/item_attrs#1", ($scope) => _attrs_script($scope, "#li/0"));
const $for_content__item_attrs = /*@__PURE__*/ _const("item_attrs", ($scope) => {
	_attrs($scope, "#li/0", $scope.item_attrs);
	$for_content__item_attrs__script($scope);
});
const $for_content__setup = ($scope) => _text($scope["#text/1"], $scope["#LoopKey"]);
const $for_content__$params = ($scope, item) => $for_content__item_attrs($scope, item?.attrs);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/6", ($scope) => _text($scope["#text/2"], $scope.count)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#ul/0", "<li> </li>", " D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, (item) => item.id]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
