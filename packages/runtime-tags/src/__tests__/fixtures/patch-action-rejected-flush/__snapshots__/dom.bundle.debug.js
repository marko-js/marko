// template.marko
const $template = "<a href=/next><!> <!></a><!><!>";
const $walks = " D%c%l%c";
const $if_content__input_title = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => _text($scope["#text/0"], $scope._.input_title), "__tests__/template.marko_1_input_title#0:6/setup");
const $if_content__setup = $if_content__input_title;
const $pattern2 = _action_resume(_let("$pattern/10", ($scope) => {
	$next($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_0_$pattern#10/action", ($scope) => $scope.$nextFn, 1);
const $nextFn3 = /*@__PURE__*/ _const("$nextFn", ($scope) => $pattern2($scope, $scope.$nextFn));
const $page = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_page#7/fill", "page/7", ($scope) => {
	_text($scope["#text/2"], $scope.page);
	$nextFn3($scope, $nextFn2($scope));
});
const $if = /*@__PURE__*/ _if("#text/3", "<b> </b>", "D ", $if_content__setup);
function $setup($scope) {
	$page($scope, 1);
	$if($scope, globalThis.__PATCH_ACTION_REJECT__ ? 0 : 1);
}
const $next__script = _script("__tests__/template.marko_0_next#11", ($scope) => _on($scope["#a/0"], "click", $scope.next));
const $next = /*@__PURE__*/ _const("next", $next__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/1"], $scope.pending ? "loading" : "ready"));
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
const $nextFn2 = ($scope) => function() {
	$page($scope, +$scope.page + 1);
};
_resumed["__tests__/template.marko_0/nextFn2"] = $nextFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
