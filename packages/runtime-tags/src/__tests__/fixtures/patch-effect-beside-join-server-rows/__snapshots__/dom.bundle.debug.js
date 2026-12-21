// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__input_a__OR__n = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_a+n#5", 4, ($scope) => _text($scope["#text/1"], $scope._.input_a + $scope.n));
const $for_content__input_a__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_a#0 ^input_a"), ($scope) => {
	_debug_el_read($scope["#div/2"]).textContent = String($scope._.input_a);
	_debug_el_read($scope["#div/2"]).dataset.runs = String(+(_debug_el_read($scope["#div/2"]).dataset.runs || 0) + 1);
});
const $for_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#4", /*@__PURE__*/ _for_closure("#text/0", ($scope) => {
	$for_content__input_a__OR__n($scope);
	$for_content__input_a__script($scope);
}, 5));
const $for_content__n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#3", /*@__PURE__*/ _fill_let("n/3", $for_content__input_a__OR__n));
const $for_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__n($scope, +$scope.n + 1);
}));
const $for_content__setup = ($scope) => {
	$for_content__input_a._($scope);
	$for_content__n($scope, 0);
	$for_content__setup__script($scope);
};
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=n>n</button><p class=j> </p><div class=e></div>", " bD l ", $for_content__setup);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_a($scope, input.a);
};
const $input_a = /*@__PURE__*/ _const("input_a", $for_content__input_a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
