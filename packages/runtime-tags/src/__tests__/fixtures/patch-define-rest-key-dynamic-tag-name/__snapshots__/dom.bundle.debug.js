// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_tag = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_tag#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_tag$1($scope["#childScope/0"], $scope._.input_tag)));
const $if_content__setup = ($scope) => {
	$if_content__input_tag._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1), $if_content__setup);
const $input_on = ($scope, input_on) => $if($scope, input_on ? 0 : 1);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_tag($scope, input.tag);
};
const $input_tag = /*@__PURE__*/ _const("input_tag", $if_content__input_tag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/child.marko
const $Pick_content__walks = "b%c";
const $Pick_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button>t</button>`)($Pick_content__template, $Pick_content__template);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Pick_content__walks, $Pick_content__walks);
const $restas_content__a = /*@__PURE__*/ _closure_get_setup("__tests__/tags/child.marko/subscribe/a#3", "a/5", ($scope) => _text($scope["#text/0"], $scope._.a), 0, "__tests__/tags/child.marko/subscribers/a#5", 0);
const $restas_content__setup = $restas_content__a;
const $restas_content = /*@__PURE__*/ _content("__tests__/tags/child.marko/content#2", " ", " ", $restas_content__setup);
_content_closures_resume($restas_content);
const $Pick_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $restas_content);
const $Pick_content__$temp_as = $Pick_content__dynamicTag;
const $Pick_content__tag_input_a__closure = /*@__PURE__*/ _closure($restas_content__a);
const $Pick_content__tag_input_a = /*@__PURE__*/ _const("a", $Pick_content__tag_input_a__closure);
const $Pick_content__$params = ($scope, $params2) => $Pick_content__$temp($scope, $params2[0]);
const $Pick_content__$temp = ($scope, $temp) => {
	$Pick_content__tag_input_a($scope, $temp.a);
	$Pick_content__$temp_as($scope, $temp.as);
};
const $t = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/t#4", /*@__PURE__*/ _fill_let("t/6", ($scope) => $Pick_content__$temp_as($scope["#childScope/0"], $scope.t)));
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$t($scope, $scope.t === "b" ? "i" : "b");
}));
function $setup($scope) {
	$Pick_content__tag_input_a($scope["#childScope/0"], 1);
	$Pick_content__tag_input_a($scope["#childScope/1"], 2);
	$t($scope, "b");
	$setup__script($scope);
}
const $input_tag = ($scope, input_tag) => $Pick_content__$temp_as($scope["#childScope/1"], input_tag);
const $input = ($scope, input) => $input_tag($scope, input.tag);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
