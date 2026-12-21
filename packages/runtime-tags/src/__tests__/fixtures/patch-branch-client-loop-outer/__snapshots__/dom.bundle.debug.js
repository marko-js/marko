// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/7", ($scope) => _text($scope["#text/0"], $scope._._.input_note), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_note#5", 0);
const $if_content__setup = $if_content__input_note;
const $for_content__if = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content__setup);
const $for_content__expand = /*@__PURE__*/ _register("__tests__/template.marko/setup/expand#4", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__if($scope, $scope._.expand ? 0 : 1), 8));
const $for_content__setup = $for_content__expand;
const $for_content__$params = ($scope, item) => _text($scope["#text/0"], item);
const $expand = /*@__PURE__*/ _fill("__tests__/template.marko/fill/expand#2", /*@__PURE__*/ _fill_let("expand/6", $for_content__expand));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$expand($scope, !$scope.expand);
}));
function $setup($scope) {
	$expand($scope, false);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<li><!><!></li>", "D%b%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($if_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
