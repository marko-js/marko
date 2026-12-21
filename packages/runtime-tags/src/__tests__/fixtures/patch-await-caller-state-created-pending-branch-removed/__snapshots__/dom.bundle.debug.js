// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $if_content__input_flag__script = _script_patch(_filled_id("__tests__/tags/show-await.marko/effect/input_flag#1 ^^input_flag"), ($scope) => document.querySelector("output").textContent += "mounted " + $scope._._.input_flag);
const $if_content__input_flag$1 = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_flag#2", "input_flag/5", $if_content__input_flag__script, ($scope) => $scope._._);
const $if_content__setup$1 = $if_content__input_flag$1;
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<b>branch</b>", 0, $if_content__setup$1);
const $await_content__input_flag = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_flag#0", "input_flag/5", ($scope) => $await_content__if($scope, $scope._.input_flag ? 0 : 1));
const $await_content__setup = $await_content__input_flag;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><p> </p>", "b%bD ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_flag$1($scope, input.flag);
};
const $input_flag__closure = /*@__PURE__*/ _closure($await_content__input_flag, $if_content__input_flag$1);
const $input_flag$1 = /*@__PURE__*/ _const("input_flag", $input_flag__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><output></output><!><!>";
const $walks = " b c%c";
const $if_content__input_flag = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_flag#4", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_flag$1($scope["#childScope/0"], $scope._.input_flag)));
const $if_content__setup = ($scope) => {
	$if_content__input_flag._($scope);
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _register("__tests__/template.marko/setup/p#5", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p)));
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/8", $if_content__p));
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill("__tests__/template.marko/fill/resolve#2", /*@__PURE__*/ _fill_let("resolve/9", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$resolve($scope);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_flag($scope, input.flag);
};
const $input_flag = /*@__PURE__*/ _const("input_flag", $if_content__input_flag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
