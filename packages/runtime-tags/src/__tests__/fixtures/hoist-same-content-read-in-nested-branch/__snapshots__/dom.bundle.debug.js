// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__item = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/1"], $scope._.item));
const $if_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	for (const div of $for_content__el_getter($scope._)) div.textContent = $for_content__format_getter($scope._)();
}));
const $if_content__setup = ($scope) => {
	$if_content__item._($scope);
	$if_content__setup__script($scope);
};
const $for_content__el_getter = /*@__PURE__*/ _hoist("#div/1");
const $for_content__format_getter = /*@__PURE__*/ _hoist("format");
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<button> </button>", " D ", $if_content__setup);
const $for_content__input_show = /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__if($scope, $scope._.input_show ? 0 : 1), 5);
const $for_content__setup = $for_content__input_show;
const $for_content__format = /*@__PURE__*/ _const("format", ($scope) => _debug_assert_hoist($scope.format));
const $for_content__item = /*@__PURE__*/ _const("item", ($scope) => {
	$for_content__format($scope, $format($scope));
	$if_content__item($scope);
});
const $for_content__$params = $for_content__item;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><div></div>", "b%b ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_show($scope, input.show);
};
const $input_show = /*@__PURE__*/ _const("input_show", $for_content__input_show);
const $format = ($scope) => () => $scope.item.toUpperCase();
_resumed["__tests__/template.marko/fn/$format#0"] = $format;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
