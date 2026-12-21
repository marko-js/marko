// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__input_link__script = _script("__tests__/template.marko/effect/input_link#0", ($scope) => _attrs_script($scope, "#a/0"));
const $for_content__input_link = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_link#2", /*@__PURE__*/ _for_closure("#text/0", ($scope) => {
	_attrs($scope, "#a/0", $scope._.input_link);
	$for_content__input_link__script($scope);
}, 5));
const $for_content__setup = $for_content__input_link;
const $for_content__$params = ($scope, item) => _text($scope["#text/1"], item);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<a> </a>", " D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_link($scope, input.link);
};
const $input_link = /*@__PURE__*/ _const("input_link", $for_content__input_link);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
