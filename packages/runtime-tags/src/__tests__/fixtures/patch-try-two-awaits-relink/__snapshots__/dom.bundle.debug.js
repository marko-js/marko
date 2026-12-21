// template.marko
const $template = "<main><!><button>x</button></main>";
const $walks = "D%b l";
const $await_content2__$params = ($scope, b) => _text($scope["#text/0"], b);
const $await_content__$params = ($scope, a) => _text($scope["#text/0"], a);
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "<i>loading</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_fast = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fast#3", "input_fast/8", ($scope) => $if_content__await_promise($scope, $scope._._.input_fast), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_fast#7", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_fast($scope);
	$await_content($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#1", "input_show/7", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1));
const $try_content__setup = ($scope) => {
	$try_content__input_show($scope);
	$try_content__input_slow($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $try_content__input_slow = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_slow#2", "input_slow/9", ($scope) => $try_content__await_promise($scope, $scope._.input_slow));
const $try = /*@__PURE__*/ _try("#text/0", "<div><!><!></div>", "D%b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {}));
function $setup($scope) {
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_fast($scope, input.fast);
	$input_slow($scope, input.slow);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_fast__closure = /*@__PURE__*/ _closure($if_content__input_fast);
const $input_fast = /*@__PURE__*/ _const("input_fast", $input_fast__closure);
const $input_slow__closure = /*@__PURE__*/ _closure($try_content__input_slow);
const $input_slow = /*@__PURE__*/ _const("input_slow", $input_slow__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
