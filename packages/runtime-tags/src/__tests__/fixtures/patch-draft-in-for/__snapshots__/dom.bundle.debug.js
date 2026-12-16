// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__name = /*@__PURE__*/ _fill_draft("__tests__/template.marko_1_name#5/fill", "name/5", ($scope) => _attr_input_value($scope, "#input/0", $scope.name, $valueChange($scope)));
const $for_content__input_prefix__OR__row_name = /*@__PURE__*/ _or(4, ($scope) => $for_content__name($scope, `${$scope._.input_prefix}${$scope.row_name}`), "__tests__/template.marko_1_input_prefix#0:4_row_name#3/setup");
const $for_content__input_prefix = /*@__PURE__*/ _for_closure("#text/0", $for_content__input_prefix__OR__row_name, "__tests__/template.marko_1_input_prefix#0:4/setup", 5);
const $for_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $for_content__setup = ($scope) => {
	$for_content__input_prefix._($scope);
	$for_content__setup__script($scope);
};
const $for_content__row_name = /*@__PURE__*/ _const("row_name", $for_content__input_prefix__OR__row_name);
const $for_content__$params = ($scope, row) => $for_content__row_name($scope, row?.name);
const $for = /*@__PURE__*/ _for_of("#text/0", "<input>", " ", $for_content__setup, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => {
	$input_rows($scope, input.rows);
	$input_prefix($scope, input.prefix);
};
const $input_prefix = /*@__PURE__*/ _const("input_prefix", $for_content__input_prefix);
const $valueChange = ($scope) => (_new_name) => $for_content__name($scope, _new_name);
_resumed["__tests__/template.marko_1/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
