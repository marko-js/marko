// tags/label.marko
const $template$1 = "<output></output>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $get__script = _script_patch(_filled_id("__tests__/tags/label.marko/effect/get#0 get"), ($scope) => {
	_debug_el_read($scope["#output/0"]).textContent = $scope.get();
	console.log("run", $scope.get());
});
const $get$1 = /*@__PURE__*/ _const("get", $get__script);
const $input$1 = ($scope, input) => $get$1($scope, input.get);
var label_default = /*@__PURE__*/ _template("__tests__/tags/label.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup = ($_) => {};
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $get$1($scope["#childScope/0"], $get($scope)));
const $input = ($scope, input) => $input_title($scope, input.title);
const $get = ($scope) => function() {
	return $scope.input_title;
};
_resumed[_filled_id("__tests__/template.marko/fn/$get#0 input_title")] = $get;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
