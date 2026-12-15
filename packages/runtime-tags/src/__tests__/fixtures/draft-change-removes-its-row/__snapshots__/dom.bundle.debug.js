// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $for_content__$pattern = _action_resume(/*@__PURE__*/ _let("$pattern/6", ($scope) => {
	$for_content__remove($scope, $scope.$pattern[0]);
	$for_content__pending($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_1_$pattern#6/action", ($scope) => $scope.$removeFn, 1);
const $for_content__$removeFn = /*@__PURE__*/ _const("$removeFn", ($scope) => $for_content__$pattern($scope, $scope.$removeFn));
const $for_content__items = /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__$removeFn($scope, $removeFn2($scope)), 3);
const $for_content__setup = ($scope) => {
	$for_content__items._($scope);
	_text($scope["#text/1"], $scope["#LoopKey"]);
};
const $for_content__remove__script = _script("__tests__/template.marko_1_remove#7", ($scope) => _on($scope["#button/0"], "click", $scope.remove));
const $for_content__remove = /*@__PURE__*/ _const("remove", $for_content__remove__script);
const $for_content__pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/2"], $scope.pending ? "removing" : ""));
const $for = /*@__PURE__*/ _for_of("#text/0", "<button><!> <!></button>", " D%c%", $for_content__setup);
const $items = /*@__PURE__*/ _draft("items/1", ($scope) => {
	$for($scope, [$scope.items, (item) => item]);
	$for_content__items($scope);
});
function $setup($scope) {
	$items($scope, [
		"a",
		"b",
		"c"
	]);
}
const $removeFn2 = ($scope) => function() {
	$items($scope._, $scope._.items.filter((it) => it !== $scope["#LoopKey"]));
	return new Promise((resolve) => globalThis.settle = resolve);
};
_resumed["__tests__/template.marko_1/removeFn2"] = $removeFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
