// template.marko
const $template = "<form method=POST action=/main><input name=main></form><!><!>";
const $walks = "D l%c";
const $setup = ($_) => {};
const $await_content__$params = ($scope, thread) => _text($scope["#text/0"], thread);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_thread = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_thread), "__tests__/template.marko_1_input_thread#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_thread._($scope);
	$await_content($scope);
};
const $input_main = /*@__PURE__*/ _const("input_main", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.input_main));
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_main($scope, input.main);
	$input_show($scope, input.show);
	$input_thread($scope, input.thread);
};
const $input_thread = /*@__PURE__*/ _const("input_thread", $if_content__input_thread);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
