// template.marko
const $template = "<button> </button><main><!></main>";
const $walks = " D lD%l";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $if_content__setup__script = _script("__tests__/template.marko/effect#4", ($scope) => {
	{
		const main = document.querySelector("main");
		main.dataset.ph = String(+(main.dataset.ph || 0) + 1);
	}
});
const $if_content__setup = $if_content__setup__script;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_outer = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_outer#3", "input_outer/9", ($scope) => $try_content__await_promise($scope, $scope._.input_outer));
const $try_content__setup = ($scope) => {
	$try_content__input_outer($scope);
	$await_content($scope);
};
const $placeholder_content__if = /*@__PURE__*/ _if("#text/0", "<b>ph</b>", 0, $if_content__setup);
const $placeholder_content__input_flag = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_flag#2", "input_flag/8", ($scope) => $placeholder_content__if($scope, $scope._.input_flag ? 0 : 1), 0, "__tests__/template.marko/subscribers/input_flag#6", 0);
const $placeholder_content__setup = $placeholder_content__input_flag;
const $placeholder_content = _content_resume("__tests__/template.marko/content#1", "<p>loading</p><!><!>", "b%", $placeholder_content__setup);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#5", /*@__PURE__*/ _fill_let("count/7", ($scope) => _text($scope["#text/1"], $scope.count)));
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_flag($scope, input.flag);
	$input_outer($scope, input.outer);
};
const $input_flag__closure = /*@__PURE__*/ _closure($placeholder_content__input_flag);
const $input_flag = /*@__PURE__*/ _const("input_flag", $input_flag__closure);
const $input_outer__closure = /*@__PURE__*/ _closure($try_content__input_outer);
const $input_outer = /*@__PURE__*/ _const("input_outer", $input_outer__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
