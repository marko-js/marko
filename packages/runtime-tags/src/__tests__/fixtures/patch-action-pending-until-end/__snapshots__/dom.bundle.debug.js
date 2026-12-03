// template.marko
const $template = "<a href=/next> </a><!><!>";
const $walks = " D l%c";
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<i>loading</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_wait = /*@__PURE__*/ _closure_get("input_wait/8", ($scope) => $try_content__await_promise($scope, $scope._.input_wait), "__tests__/template.marko_1_input_wait#0:5/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_wait($scope);
	$await_content($scope);
};
const $go__script = _script("__tests__/template.marko_0_go#6", ($scope) => _on($scope["#a/0"], "click", $scope.go));
const $go = _action_resume(_let("go/6", ($scope) => {
	$go_pending($scope, $scope.go?.pending);
	$go__script($scope);
}), "go/6", 0, ($_) => $go_pending, "__tests__/template.marko_0_go#6/action");
const $go_pending = /*@__PURE__*/ _const("go_pending", ($scope) => _text($scope["#text/1"], $scope.go_pending ? "going" : "idle"));
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$go($scope);
	$try($scope);
}
const $input = ($scope, input) => $input_wait($scope, input.wait);
const $input_wait__closure = /*@__PURE__*/ _closure($try_content__input_wait);
const $input_wait = /*@__PURE__*/ _const("input_wait", $input_wait__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
