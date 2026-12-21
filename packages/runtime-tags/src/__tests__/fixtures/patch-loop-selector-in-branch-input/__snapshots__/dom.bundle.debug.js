// template.marko
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $for_content__input_selected = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_selected#3", /*@__PURE__*/ _for_selector("#ul/0", "input_selected", ($scope) => _text($scope["#text/1"], $scope._._.input_selected === $scope["#LoopKey"] ? "*" : ""), ($scope) => $scope._));
const $for_content__setup = ($scope) => {
	$for_content__input_selected._($scope);
	_text($scope["#text/0"], $scope["#LoopKey"]);
};
const $if_content__input_selected = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_selected#2", /*@__PURE__*/ _if_closure("#text/0", 0, $for_content__input_selected));
const $if_content__setup = ($scope) => {
	$if_content__input_selected._($scope);
	$if_content__rows._($scope);
};
const $if_content__for = /*@__PURE__*/ _for_of("#ul/0", "<li><!><!></li>", "D%b%", $for_content__setup);
const $if_content__rows = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__for($scope, [$scope._.rows, "id"]));
const $rows = /*@__PURE__*/ _fill("__tests__/template.marko/fill/rows#1", /*@__PURE__*/ _fill_let("rows/5", ($scope) => {
	$rows_length($scope, $scope.rows?.length);
	$if_content__rows($scope);
}));
const $if = /*@__PURE__*/ _if("#text/0", "<ul></ul>", " ", $if_content__setup);
const $rows_length = /*@__PURE__*/ _const("rows_length", ($scope) => $if($scope, $scope.rows_length ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$rows($scope, [...$scope.rows, { id: $scope.rows.length + 1 }]);
}));
function $setup($scope) {
	$rows($scope, [
		{ id: 1 },
		{ id: 2 },
		{ id: 3 }
	]);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_selected($scope, input.selected);
const $input_selected = /*@__PURE__*/ _const("input_selected", $if_content__input_selected);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
