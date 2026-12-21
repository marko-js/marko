// template.marko
const $template = "<main><ul></ul><button>+</button></main>";
const $walks = "D b l";
const $for_content__input_note = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_note#2", /*@__PURE__*/ _for_closure("#ul/0", ($scope) => _text($scope["#text/2"], $scope._.input_note), 6));
const $for_content__setup = ($scope) => {
	$for_content__input_note._($scope);
	_text($scope["#text/0"], $scope["#LoopKey"]);
};
const $for_content__$params = ($scope, $_, v) => _text($scope["#text/1"], v);
const $for = /*@__PURE__*/ _for_in("#ul/0", "<li><!>=<!> (<!>)</li>", "D%c%c%", $for_content__setup, $for_content__$params);
const $pairs = /*@__PURE__*/ _fill("__tests__/template.marko/fill/pairs#1", /*@__PURE__*/ _fill_let("pairs/5", ($scope) => $for($scope, [$scope.pairs])));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$pairs($scope, {
		...$scope.pairs,
		["k" + Object.keys($scope.pairs).length]: 2
	});
}));
function $setup($scope) {
	$pairs($scope, { a: 1 });
	$setup__script($scope);
}
const $input = ($scope, input) => $input_note($scope, input.note);
const $input_note = /*@__PURE__*/ _const("input_note", $for_content__input_note);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
