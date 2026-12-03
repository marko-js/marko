// template.marko
const $template = "<a>Next</a><p>Page <!></p>";
const $walks = " b Db%l";
const $setup = ($_) => {};
const $next__script = _script("__tests__/template.marko_0_next#9", ($scope) => _on($scope["#a/0"], "click", $scope.next));
const $next = _action_resume(_let("next/9", ($scope) => {
	$next_pending($scope, $scope.next?.pending);
	$next__script($scope);
}), "next/9", ($scope) => $scope.$nextFn, ($_) => $next_pending, "__tests__/template.marko_0_next#9/action");
const $nextFn3 = /*@__PURE__*/ _const("$nextFn", ($scope) => $next($scope, $scope.$nextFn));
const $page = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_page#6/fill", "page/6", ($scope) => {
	_attr($scope["#a/0"], "href", `?page=${$scope.page + 1}`);
	_text($scope["#text/2"], $scope.page);
	$nextFn3($scope, $nextFn2($scope));
});
const $input_page = $page;
const $next_pending = /*@__PURE__*/ _const("next_pending", ($scope) => _attr_class_item($scope["#p/1"], "pending", $scope.next_pending));
const $input = ($scope, input) => $input_page($scope, input.page);
const $nextFn2 = ($scope) => function() {
	$page($scope, $scope.page + 1);
};
_resumed["__tests__/template.marko_0/nextFn2"] = $nextFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
