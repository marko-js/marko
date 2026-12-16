// template.marko
const $template = "<form method=POST action=/send><input name=msg><input name=plain></form><p> </p>";
const $walks = " D b lD l";
const $msg = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_msg#8/fill", "msg/8", ($scope) => {
	_attr_input_value($scope, "#input/1", $scope.msg, $valueChange($scope));
	_text($scope["#text/3"], $scope.msg);
});
const $input_msg = $msg;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#form/0"], "submit", function(ev) {
		ev.preventDefault();
		$msg($scope, "");
	});
	_attr_input_value_script($scope, "#input/1");
});
const $setup = $setup__script;
const $input_plain = /*@__PURE__*/ _const("input_plain", ($scope) => _attr_input_value_default($scope, "#input/2", $scope.input_plain));
const $input = ($scope, input) => {
	$input_msg($scope, input.msg);
	$input_plain($scope, input.plain);
};
const $valueChange = ($scope) => (_new_msg) => $msg($scope, _new_msg);
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
