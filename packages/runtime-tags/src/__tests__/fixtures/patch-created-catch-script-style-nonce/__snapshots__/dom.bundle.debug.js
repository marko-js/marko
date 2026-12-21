// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_fail = ($scope, input_fail) => $input_fail$1($scope["#childScope/0"], input_fail);
const $input_attrs = ($scope, input_attrs) => $input_attrs$1($scope["#childScope/0"], input_attrs);
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_attrs($scope, input.attrs);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/holder.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_fail#3", "input_fail/6", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"));
const $try_content__setup = $try_content__input_fail;
const $catch_content__input_attrs__script = _script("__tests__/tags/holder.marko/effect/input_attrs#1", ($scope) => _attrs_script($scope, "#style/2"));
const $catch_content__input_attrs = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_attrs#2", "input_attrs/5", ($scope) => {
	_attrs($scope, "#style/2", {
		nonce: $scope.$global.cspNonce,
		...$scope._.input_attrs
	});
	$catch_content__input_attrs__script($scope);
}, 0, "__tests__/tags/holder.marko/subscribers/input_attrs#4", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_attrs($scope);
	_attr_nonce($scope, "#script/0");
	_attr_nonce($scope, "#style/1");
	_attr_nonce($scope, "#style/2");
};
const $catch_content = _content_resume("__tests__/tags/holder.marko/content#0", "<script>window.fromCatch = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>", " b b ", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_attrs($scope, input.attrs);
	$input_fail($scope, input.fail);
};
const $input_attrs__closure = /*@__PURE__*/ _closure($catch_content__input_attrs);
const $input_attrs = /*@__PURE__*/ _const("input_attrs", $input_attrs__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, "b%c", $setup, $input);
