// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
function boom() {
	throw new Error("boom");
}
const $try_content__item__OR__failed = /*@__PURE__*/ _or(3, ($scope) => _text($scope["#text/1"], $scope.failed ? boom() : $scope._.item));
const $try_content__item = /*@__PURE__*/ _closure_get("item/3", $try_content__item__OR__failed, 0, "__tests__/template.marko/subscribe/item#1");
const $try_content__failed = /*@__PURE__*/ _let("failed/2", $try_content__item__OR__failed);
const $try_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$try_content__failed($scope, true);
}));
const $try_content__setup = ($scope) => {
	$try_content__item($scope);
	$try_content__failed($scope, false);
	$try_content__setup__script($scope);
};
const $for_content__try = /*@__PURE__*/ _try("#text/0", "<button> </button>", " D ", $try_content__setup, 0, 1);
const $for_content__setup = $for_content__try;
const $for_content__item__closure = /*@__PURE__*/ _closure($try_content__item);
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__item__closure);
const $for_content__$params = $for_content__item;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
