// template.marko
const $template = "<button>show</button><!><!>";
const $walks = " b%c";
const $if_content__input_attrs__script = _script("__tests__/template.marko/effect/input_attrs#1", ($scope) => {
	_attrs_script($scope, "#script/0");
	_attrs_script($scope, "#style/1");
});
const $if_content__input_attrs = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => {
	_attrs($scope, "#script/0", {
		nonce: $scope.$global.cspNonce,
		...$scope._.input_attrs
	});
	_attrs($scope, "#style/1", {
		nonce: $scope.$global.cspNonce,
		...$scope._.input_attrs
	});
	$if_content__input_attrs__script($scope);
});
const $if_content__setup = ($scope) => {
	$if_content__input_attrs._($scope);
	_attr_nonce($scope, "#script/0");
	_attr_nonce($scope, "#style/1");
};
const $if = /*@__PURE__*/ _if("#text/1", "<script>window.fromSpread = 1<\/script><style>.b { color: blue }</style>", " b ", $if_content__setup);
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
