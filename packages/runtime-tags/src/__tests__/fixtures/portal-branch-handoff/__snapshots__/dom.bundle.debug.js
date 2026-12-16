// tags/modal.marko
const $template$2 = "";
const $walks$2 = "";
function $portal_cleanup$1($scope) {
	const el = document.body;
	if ($scope["Portal:0"] & 1) el.classList.remove("active");
}
_script("__tests__/tags/modal.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup$1));
function $setup$2($scope) {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup$1);
	});
}
const $input_open$1 = /*@__PURE__*/ _const("input_open", ($scope) => {
	_portal_commit($scope, () => _portal_class_item($scope, 0, 1, document.body, "active", $scope.input_open));
	_return($scope, $scope.input_open);
});
const $input$2 = ($scope, input) => $input_open$1($scope, input.open);
var modal_default = /*@__PURE__*/ _template("__tests__/tags/modal.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$2), $input$2);

// tags/sibling.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("active");
}
_script("__tests__/tags/sibling.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "active");
});
const $if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $input_open__OR__input_show = /*@__PURE__*/ _or(5, ($scope) => $if($scope, !$scope.input_open && $scope.input_show ? 0 : 1));
const $input_open = /*@__PURE__*/ _const("input_open", $input_open__OR__input_show);
const $input_show$1 = /*@__PURE__*/ _const("input_show", $input_open__OR__input_show);
const $input$1 = ($scope, input) => {
	$input_open($scope, input.open);
	$input_show$1($scope, input.show);
};
var sibling_default = /*@__PURE__*/ _template("__tests__/tags/sibling.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button><!><output> </output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b1bD l/${_w0}&b`)("b%c");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", 0, ($_) => $m);
const $input_show__OR__open = /*@__PURE__*/ _or(9, ($scope) => $dynamicTag($scope, $scope.input_show && modal_default, ($_) => ({ open: $scope.open })));
const $open = /*@__PURE__*/ _let("open/8", ($scope) => {
	$input_open($scope["#childScope/4"], $scope.open);
	$input_show__OR__open($scope);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $m = _var_resume("__tests__/template.marko_0_m#10/var", ($scope, m) => _text($scope["#text/3"], m));
const $input_show = /*@__PURE__*/ _const("input_show", ($scope) => {
	$input_show$1($scope["#childScope/4"], $scope.input_show);
	$input_show__OR__open($scope);
});
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
