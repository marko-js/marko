// template.marko
const $template = "<div> </div>";
const $walks = " D l";
const $setup = ($_) => {};
const $el_getter = /*@__PURE__*/ _el("#div/0");
const $input_label__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_label#0 input_label"), ($scope) => {
	{
		const get = $el_getter($scope);
		get().dataset.seen = $scope.input_label;
	}
});
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/1"], $scope.input_label);
	$input_label__script($scope);
});
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
