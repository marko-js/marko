// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $tag_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/5", ($scope) => _text($scope["#text/1"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#5", 0);
const $tag_content__setup = ($scope) => {
	$tag_content__input_label($scope);
	_attr_nonce($scope, "#script/0");
};
const $tag_content = _content_resume("__tests__/template.marko/content#1", "<script>window.fromTag = (window.fromTag || 0) + 1<\/script><p> </p>", " bD ", $tag_content__setup);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $tag_content);
const $if_content__tag = /*@__PURE__*/ _fill("__tests__/template.marko/fill/tag#4", /*@__PURE__*/ _fill_let("tag/2", ($scope) => $if_content__dynamicTag($scope, $scope.tag)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__tag($scope, $scope.tag === "div" ? "section" : "div");
}));
const $if_content__setup = ($scope) => {
	$if_content__tag($scope, "div");
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<button>swap</button><!><!>", " b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($tag_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
