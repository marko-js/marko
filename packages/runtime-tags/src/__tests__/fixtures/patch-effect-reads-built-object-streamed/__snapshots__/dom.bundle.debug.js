// template.marko
const $template = "<output></output><!><!>";
const $walks = " b%c";
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $item__script = _script_patch(_filled_id("__tests__/template.marko/effect/item#0 item"), ($scope) => {
	_debug_el_read($scope["#output/0"]).textContent = JSON.stringify($scope.item);
	console.log("run", JSON.stringify($scope.item));
});
const $item = /*@__PURE__*/ _const("item", $item__script);
const $input_obj__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_obj+input_title#1", 6, ($scope) => $item($scope, $scope.input_obj ?? { t: $scope.input_title }));
const $input_obj = /*@__PURE__*/ _const("input_obj", $input_obj__OR__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_obj__OR__input_title);
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<p> </p>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $setup = $await_content;
const $input_value = $await_promise;
const $input = ($scope, input) => {
	$input_obj($scope, input.obj);
	$input_title($scope, input.title);
	$input_value($scope, input.value);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
