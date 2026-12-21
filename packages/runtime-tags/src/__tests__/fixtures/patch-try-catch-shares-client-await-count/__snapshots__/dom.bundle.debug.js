// template.marko
const $template = "<main><!><button>x</button></main>";
const $walks = "D%b l";
const $await_content2__$params = ($scope, c) => _text($scope["#text/0"], c);
const $await_content__$params = ($scope, a) => _text($scope["#text/0"], a);
const $catch_content__$params = ($scope, e) => _text($scope["#text/0"], e?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#5", "<s> </s>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "<i>loading</i>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $if_content__pending = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/pending#3", "pending/7", ($scope) => $if_content__await_promise($scope, $scope._._.pending), ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__pending($scope);
	$await_content2($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__input_a = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_a#2", "input_a/6", ($scope) => $try_content2__await_promise($scope, $scope._._.input_a), ($scope) => $scope._._);
const $try_content2__setup = ($scope) => {
	$try_content2__input_a($scope);
	$await_content($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $try_content__pending = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/pending#1", "pending/7", ($scope) => $try_content__if($scope, $scope._.pending ? 0 : 1));
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $try_content__setup = ($scope) => {
	$try_content__pending($scope);
	$try_content__try($scope);
};
const $pending__closure = /*@__PURE__*/ _closure($try_content__pending, $if_content__pending);
const $pending = /*@__PURE__*/ _fill("__tests__/template.marko/fill/pending#6", /*@__PURE__*/ _fill_let("pending/5", $pending__closure));
const $try = /*@__PURE__*/ _try("#text/0", "<div><!><!></div>", "D%b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$pending($scope, new Promise((r) => globalThis.__resolve = r));
}));
function $setup($scope) {
	$pending($scope, null);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_a($scope, input.a);
const $input_a__closure = /*@__PURE__*/ _closure($try_content2__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
