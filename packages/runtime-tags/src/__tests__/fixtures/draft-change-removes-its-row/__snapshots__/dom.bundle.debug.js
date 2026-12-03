// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $for_content__remove__script = _script("__tests__/template.marko_1_remove#6", ($scope) => _on($scope["#a/0"], "click", $scope.remove));
const $for_content__remove = _action_resume(/*@__PURE__*/ _let("remove/6", ($scope) => {
	$for_content__remove_pending($scope, $scope.remove?.pending);
	$for_content__remove__script($scope);
}), "remove/6", ($scope) => $scope.$removeFn, ($_) => $for_content__remove_pending, "__tests__/template.marko_1_remove#6/action");
const $for_content__$removeFn = /*@__PURE__*/ _const("$removeFn", ($scope) => $for_content__remove($scope, $scope.$removeFn));
const $for_content__items = /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__$removeFn($scope, $removeFn2($scope)), 3);
const $for_content__setup = ($scope) => {
	$for_content__items._($scope);
	_attr($scope["#a/0"], "href", `/remove/${$scope["#LoopKey"]}`);
	_text($scope["#text/1"], $scope["#LoopKey"]);
};
const $for_content__remove_pending = /*@__PURE__*/ _const("remove_pending", ($scope) => _text($scope["#text/2"], $scope.remove_pending ? "removing" : ""));
const $for = /*@__PURE__*/ _for_of("#text/0", "<a><!> <!></a>", " D%c%", $for_content__setup);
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
};
_resumed["__tests__/template.marko_1/removeFn2"] = $removeFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
