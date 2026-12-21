// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input_promise = ($scope, input_promise) => $input_promise$1($scope["#childScope/0"], input_promise);
const $input_attrs = ($scope, input_attrs) => $input_attrs$1($scope["#childScope/0"], input_attrs);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
	$input_attrs($scope, input.attrs);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/holder.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $await_content__input_attrs__script = _script("__tests__/tags/holder.marko/effect/input_attrs#0", ($scope) => _attrs_script($scope, "#style/2"));
const $await_content__input_attrs = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_attrs#1", "input_attrs/7", ($scope) => {
	_attrs($scope, "#style/2", {
		nonce: $scope.$global.cspNonce,
		...$scope._._.input_attrs
	});
	$await_content__input_attrs__script($scope);
}, ($scope) => $scope._._, "__tests__/tags/holder.marko/subscribers/input_attrs#5", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_attrs($scope);
	_attr_nonce($scope, "#script/0");
	_attr_nonce($scope, "#style/1");
	_attr_nonce($scope, "#style/2");
};
const $await_content__$params = ($scope, value) => _text($scope["#text/3"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<script>window.fromAwait = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style><p> </p>", " b b bD ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_promise = /*@__PURE__*/ _register("__tests__/tags/holder.marko/setup/input_promise#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_promise)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
	$input_attrs($scope, input.attrs);
};
const $input_promise = /*@__PURE__*/ _const("input_promise", $if_content__input_promise);
const $input_attrs__closure = /*@__PURE__*/ _closure($await_content__input_attrs);
const $input_attrs = /*@__PURE__*/ _const("input_attrs", $input_attrs__closure);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, "b%c", 0, $input);
