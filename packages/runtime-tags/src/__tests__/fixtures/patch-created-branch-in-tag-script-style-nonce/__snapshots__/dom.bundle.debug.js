// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input_attrs = ($scope, input_attrs) => $input_attrs$1($scope["#childScope/0"], input_attrs);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_attrs($scope, input.attrs);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/holder.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_attrs__script = _script("__tests__/tags/holder.marko/effect/input_attrs#0", ($scope) => _attrs_script($scope, "#style/2"));
const $if_content__input_attrs = /*@__PURE__*/ _register("__tests__/tags/holder.marko/setup/input_attrs#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_attrs($scope, "#style/2", {
		nonce: $scope.$global.cspNonce,
		...$scope._.input_attrs
	});
	$if_content__input_attrs__script($scope);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_attrs._($scope);
	_attr_nonce($scope, "#script/0");
	_attr_nonce($scope, "#style/1");
	_attr_nonce($scope, "#style/2");
};
const $if = /*@__PURE__*/ _if("#text/0", "<script>window.fromIf = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>", " b b ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_attrs($scope, input.attrs);
};
const $input_attrs = /*@__PURE__*/ _const("input_attrs", $if_content__input_attrs);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, "b%c", 0, $input);
