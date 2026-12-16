// template.marko
const $template = "<a href=/1 class=one>1</a><a href=/3 class=plain>3</a><p><!>|<!></p><!><!>";
const $walks = " cD%c%l%c";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "wait");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_slow = /*@__PURE__*/ _closure_get("input_slow/13", ($scope) => $try_content__await_promise($scope, $scope._._.input_slow), "__tests__/template.marko_2_input_slow#0:7/subscribe", ($scope) => $scope._._);
const $try_content__setup = ($scope) => {
	$try_content__input_slow($scope);
	$await_content($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $if_content__setup = $if_content__try;
const $page = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_page#8/fill", "page/8", ($scope) => _text($scope["#text/1"], $scope.page));
const $input_page = $page;
const $pattern2 = _action_resume(_let("$pattern/10", ($scope) => {
	$save($scope, $scope.$pattern[0]);
	$saving($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_0_$pattern#10/action", 0, 1);
const $save = /*@__PURE__*/ _const("save");
const $saving = /*@__PURE__*/ _const("saving", ($scope) => _text($scope["#text/2"], $scope.saving ? "saving" : "idle"));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#a/0"], "click", function() {
	$scope.save();
	$page($scope, $scope.page + 1);
}));
function $setup($scope) {
	$pattern2($scope);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/3", "<!><!><!>", "b%", $if_content__setup);
const $input_slow__closure = /*@__PURE__*/ _closure($try_content__input_slow);
const $input_slow = /*@__PURE__*/ _const("input_slow", ($scope) => {
	$if($scope, $scope.input_slow ? 0 : 1);
	$input_slow__closure($scope);
});
const $input = ($scope, input) => {
	$input_page($scope, input.page);
	$input_slow($scope, input.slow);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
