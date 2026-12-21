// template.marko
const $template = "<button>show</button><!><!>";
const $walks = " b%c";
function boom() {
	throw new Error("boom");
}
const $catch_content__setup = ($scope) => {
	_attr_nonce($scope, "#script/0");
	_attr_nonce($scope, "#style/1");
};
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<script>window.fromCatch = 1<\/script><style>.d { color: purple }</style>", " b ", $catch_content__setup);
const $try_content__fail = /*@__PURE__*/ _closure_get("fail/3", ($scope) => _text($scope["#text/0"], $scope._.fail ? boom() : "ok"), 0, "__tests__/template.marko/subscribe/fail#1");
const $try_content__setup = $try_content__fail;
const $fail__closure = /*@__PURE__*/ _closure($try_content__fail);
const $fail = /*@__PURE__*/ _let("fail/2", $fail__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$fail($scope, true);
}));
function $setup($scope) {
	$fail($scope, false);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
