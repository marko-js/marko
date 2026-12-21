// template.marko
const $template = "<ul></ul>";
const $walks = " b";
const $setup = ($_) => {};
const $if_content__notes = /*@__PURE__*/ _fill("__tests__/template.marko/fill/notes#3", /*@__PURE__*/ _fill_let("notes/2", ($scope) => _text($scope["#text/0"], $scope.notes)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__notes($scope, +$scope.notes + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__notes($scope, 0);
	$if_content__setup__script($scope);
};
const $for_content__if = /*@__PURE__*/ _if("#text/1", "<span> </span><button>note</button>", "D l ", $if_content__setup);
const $for_content__$params = ($scope, item) => {
	_text($scope["#text/0"], item?.label);
	$for_content__if($scope, item?.detailed ? 0 : 1);
};
const $for = /*@__PURE__*/ _for_of("#ul/0", "<li><!><!></li>", "D%b%", 0, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
