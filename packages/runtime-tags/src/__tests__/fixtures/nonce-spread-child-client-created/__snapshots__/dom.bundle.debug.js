// tags/styled.marko
const $template$1 = "<script>window.fromChild = 1<\/script><style>.e { color: teal }</style>";
const $walks$1 = " b b";
function $setup$1($scope) {
	_attr_nonce($scope, "#script/0");
	_attr_nonce($scope, "#style/1");
}
const $input_attrs__script = _script("__tests__/tags/styled.marko/effect/input_attrs#0", ($scope) => {
	_attrs_script($scope, "#script/0");
	_attrs_script($scope, "#style/1");
});
const $input_attrs$1 = /*@__PURE__*/ _const("input_attrs", ($scope) => {
	_attrs($scope, "#script/0", {
		nonce: $scope.$global.cspNonce,
		...$scope.input_attrs
	});
	_attrs($scope, "#style/1", {
		nonce: $scope.$global.cspNonce,
		...$scope.input_attrs
	});
	$input_attrs__script($scope);
});
const $input$1 = ($scope, input) => $input_attrs$1($scope, input.attrs);
var styled_default = /*@__PURE__*/ _template("__tests__/tags/styled.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<button>show</button><!><!>";
const $walks = " b%c";
const $if_content__input_attrs = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_attrs$1($scope["#childScope/0"], $scope._.input_attrs));
const $if_content__setup = ($scope) => {
	$if_content__input_attrs._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/5", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_attrs($scope, input.attrs);
const $input_attrs = /*@__PURE__*/ _const("input_attrs", $if_content__input_attrs);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
