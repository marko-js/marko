// template.marko
const $template = "<button>Toggle</button><!><!>";
const $walks = " b%c";
const $if_content__label = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/1"], $scope._.label));
const $if_content__setup = ($scope) => {
	$if_content__label._($scope);
	$if_content__$link._($scope);
};
const $if_content__$link__script = _script("__tests__/template.marko/effect/link#1", ($scope) => _attrs_script($scope, "#a/0"));
const $if_content__$link = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_attrs($scope, "#a/0", $scope._.$link);
	$if_content__$link__script($scope);
});
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<a> </a>", " D ", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _for_closure("#text/1", ($scope) => $for_content__if($scope, $scope._.open ? 0 : 1), 9);
const $for_content__setup = ($scope) => {
	$for_content__open._($scope);
	$for_content__link_href._($scope);
};
const $for_content__link_href = /*@__PURE__*/ _for_closure("#text/1", ($scope) => _attr($scope["#a/1"], "href", $scope._.link_href), 10);
const $for_content__$params = ($scope, page) => $for_content__page($scope, page);
const $for_content__page = ($scope, page) => {
	$for_content__$link($scope, (({ label, ...$link }) => $link)(page || {}));
	$for_content__label($scope, page?.label);
};
const $for_content__$link = /*@__PURE__*/ _const("$link", $if_content__$link);
const $for_content__label = /*@__PURE__*/ _const("label", $if_content__label);
const $open = /*@__PURE__*/ _let("open/6", $for_content__open);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $link2 = ($scope, link) => $link_href($scope, link?.href);
const $link_href = /*@__PURE__*/ _const("link_href", $for_content__link_href);
const $input_home = $link2;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<!><!><a>Home</a>", "b%b ", $for_content__setup, $for_content__$params);
const $input_pages = ($scope, input_pages) => $for($scope, [input_pages]);
const $input = ($scope, input) => {
	$input_home($scope, input.home);
	$input_pages($scope, input.pages);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
