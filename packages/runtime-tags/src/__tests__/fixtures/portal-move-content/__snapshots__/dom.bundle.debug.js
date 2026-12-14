// template.marko
const $template = "<div id=a></div><div id=b></div><button>Move</button>";
const $walks = "c b";
const $portal_content__input_item = /*@__PURE__*/ _closure_get("input_item/6", ($scope) => _text($scope["#text/0"], $scope._.input_item.toString()), 0, "__tests__/template.marko_1_input_item#0:4/subscribe");
const $portal_content__setup = $portal_content__input_item;
const $target = /*@__PURE__*/ _let("target/5", ($scope) => _portal_place($scope, $scope.target, (el) => _portal_move($scope, "BranchScopes:#portal/1", el)));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$target($scope, $scope.target === "#a" ? "#b" : "#a");
}));
function $setup($scope) {
	$scope["BranchScopes:#portal/1"] = $portal;
	$target($scope, "#a");
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("<span>Content: <!></span>", "Db%", $portal_content__setup);
const $input = ($scope, input) => $input_item($scope, input.item);
const $input_item__closure = /*@__PURE__*/ _closure($portal_content__input_item);
const $input_item = /*@__PURE__*/ _const("input_item", $input_item__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "c b", $setup, $input);
