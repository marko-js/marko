// template.marko
const $template = "<!><!><form method=POST action=/save><input name=text></form><!><!>";
const $walks = "b%bD l%c";
const $await_content2__$params = ($scope, created) => _text($scope["#text/0"], created);
const $await_content__$params = ($scope, shown) => _text($scope["#text/0"], shown);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $if_content__input_created = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_created#1", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_created)));
const $if_content__setup = ($scope) => {
	$if_content__input_created._($scope);
	$await_content2($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup = $await_content;
const $input_shown = $await_promise;
const $input_text = /*@__PURE__*/ _const("input_text", ($scope) => _attr_input_value_default($scope, "#input/1", $scope.input_text));
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $input_created = /*@__PURE__*/ _const("input_created", ($scope) => {
	$if($scope, $scope.input_created ? 0 : 1);
	$if_content__input_created($scope);
});
const $input = ($scope, input) => {
	$input_shown($scope, input.shown);
	$input_text($scope, input.text);
	$input_created($scope, input.created);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
