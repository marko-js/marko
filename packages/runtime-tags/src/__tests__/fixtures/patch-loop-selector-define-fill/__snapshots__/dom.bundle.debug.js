// template.marko
const $List_content__walks = " b b";
const $List_content__template = "<ul></ul><button class=add>+</button>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($List_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($List_content__walks);
const $for_content__selected__OR__flag__script = _script_patch(_filled_id("__tests__/template.marko/effect/selected+flag#3 ^selected"), ($scope) => _debug_el_read($scope["#li/0"]).className = $scope._.flag && $scope._.selected === $scope["#LoopKey"] ? "sel" : "");
const $for_content__selected__OR__flag = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/selected+flag#8", 2, $for_content__selected__OR__flag__script);
const $for_content__selected = /*@__PURE__*/ _register("__tests__/template.marko/setup/selected#6", /*@__PURE__*/ _for_selector("#ul/0", "selected", $for_content__selected__OR__flag));
const $for_content__setup = ($scope) => {
	$for_content__selected._($scope);
	$for_content__flag._($scope);
	_text($scope["#text/1"], $scope["#LoopKey"]);
};
const $for_content__flag = /*@__PURE__*/ _register("__tests__/template.marko/setup/flag#7", /*@__PURE__*/ _for_closure("#ul/0", $for_content__selected__OR__flag, 8));
const $List_content__for = /*@__PURE__*/ _for_of("#ul/0", "<li> </li>", " D ", $for_content__setup);
const $List_content__rows = /*@__PURE__*/ _fill("__tests__/template.marko/fill/rows#5", /*@__PURE__*/ _fill_let("rows/6", ($scope) => $List_content__for($scope, [$scope.rows, "id"])));
const $List_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/1"], "click", function() {
	$List_content__rows($scope, [...$scope.rows, { id: $scope.rows.length + 1 }]);
}));
const $List_content__setup = ($scope) => {
	$List_content__rows($scope, [
		{ id: 1 },
		{ id: 2 },
		{ id: 3 }
	]);
	$List_content__setup__script($scope);
};
const $List_content__tag_input_selected = /*@__PURE__*/ _const("selected", $for_content__selected);
const $List_content__tag_input_flag = /*@__PURE__*/ _const("flag", $for_content__flag);
const $List_content__$params = ($scope, $params2) => $List_content__$temp($scope, $params2[0]);
const $List_content__$temp = ($scope, $temp) => {
	$List_content__tag_input_selected($scope, $temp.selected);
	$List_content__tag_input_flag($scope, $temp.flag);
};
const $on = /*@__PURE__*/ _fill("__tests__/template.marko/fill/on#4", /*@__PURE__*/ _fill_let("on/5", ($scope) => $List_content__tag_input_flag($scope["#childScope/0"], $scope.on)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup($scope) {
	$List_content__setup($scope["#childScope/0"]);
	$on($scope, true);
	$setup__script($scope);
}
const $input_sel = ($scope, input_sel) => $List_content__tag_input_selected($scope["#childScope/0"], input_sel);
const $input = ($scope, input) => $input_sel($scope, input.sel);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
