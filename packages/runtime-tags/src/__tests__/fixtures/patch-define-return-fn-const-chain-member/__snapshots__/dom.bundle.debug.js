// tags/reader.marko
const $template$1 = "<button class=call>call</button><pre></pre>";
const $walks$1 = " b b";
const $setup$1 = ($_) => {};
const $input_fn__OR__input_label__script = _script_patch(_filled_id("__tests__/tags/reader.marko/effect/input_fn+input_label#0 input_fn input_label"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += (el.fn === $scope.input_fn ? "same;" : "new;") + $scope.input_label;
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.input_fn;
	}
});
const $input_fn__OR__input_label = /*@__PURE__*/ _or_setup("__tests__/tags/reader.marko/setup/input_fn+input_label#1", 6, $input_fn__OR__input_label__script);
const $input_fn = /*@__PURE__*/ _const("input_fn", $input_fn__OR__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_fn__OR__input_label);
const $input$1 = ($scope, input) => {
	$input_fn($scope, input.fn);
	$input_label($scope, input.label);
};
var reader_default = /*@__PURE__*/ _template("__tests__/tags/reader.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `0&b/${_w0}&`)($walks$1);
const $Make_content__api = ($scope, api) => $Make_content__api_nested($scope, api.nested);
const $Make_content__title = /*@__PURE__*/ _const("title", ($scope) => $Make_content__api($scope, { nested: { go: $go($scope) } }));
const $Make_content__api_nested = /*@__PURE__*/ _const("api_nested", ($scope) => _return($scope, $scope.api_nested));
const $Make_content__$params = ($scope, $params2) => $Make_content__$temp($scope, $params2[0]);
const $Make_content__$temp = ($scope, $temp) => $Make_content__title($scope, $temp.title);
const $r = _var_resume("__tests__/template.marko/var/r#1", ($scope, r) => $input_fn($scope["#childScope/2"], r?.go));
const $input_title = ($scope, input_title) => {
	$Make_content__title($scope["#childScope/0"], input_title);
	$input_label($scope["#childScope/2"], input_title);
};
const $input = ($scope, input) => $input_title($scope, input.title);
function $setup($scope) {
	_var($scope, "#childScope/0", $r);
}
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.title;
};
_resumed[_filled_id("__tests__/template.marko/fn/$go#0 title")] = $go;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
