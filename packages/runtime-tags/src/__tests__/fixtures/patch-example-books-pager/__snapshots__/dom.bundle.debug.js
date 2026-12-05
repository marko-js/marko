// template.marko
const $template = "<a>Next</a><p>Page <!></p>";
const $walks = " b Db%l";
const $setup = ($_) => {};
const $pattern2 = _action_resume(_let("$pattern/9", ($scope) => {
	$next($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), ($scope) => $scope.$nextFn, 1, "__tests__/template.marko_0_$pattern#9/action");
const $nextFn3 = /*@__PURE__*/ _const("$nextFn", ($scope) => $pattern2($scope, $scope.$nextFn));
const $page = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_page#6/fill", "page/6", ($scope) => {
	_attr($scope["#a/0"], "href", `?page=${$scope.page + 1}`);
	_text($scope["#text/2"], $scope.page);
	$nextFn3($scope, $nextFn2($scope));
});
const $input_page = $page;
const $next__script = _script("__tests__/template.marko_0_next#10", ($scope) => _on($scope["#a/0"], "click", $scope.next));
const $next = /*@__PURE__*/ _const("next", $next__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _attr_class_item($scope["#p/1"], "pending", $scope.pending));
const $input = ($scope, input) => $input_page($scope, input.page);
const $nextFn2 = ($scope) => function() {
	$page($scope, $scope.page + 1);
};
_resumed["__tests__/template.marko_0/nextFn2"] = $nextFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
