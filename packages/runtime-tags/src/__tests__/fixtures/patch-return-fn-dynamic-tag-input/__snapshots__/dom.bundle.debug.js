// tags/v:make.marko.register-default.js
_resumed["__tests__/tags/make.marko"] = make_default;

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
function $setup($scope) {
	$input_tag($scope["#childScope/0"], make_default);
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_title$1 = /*@__PURE__*/ _const("input_title", ($scope) => _return($scope, $_return($scope)));
const $input$1 = ($scope, input) => $input_title$1($scope, input.title);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/make.marko/fn/$_return#0 input_title")] = $_return;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// tags/host.marko
const $template = "<!><!><button class=call>call</button><pre></pre>";
const $walks = "b1b b b";
const $setup = ($_) => {};
_dynamic_tag_var_resume("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $fn);
const $fn__script = _script("__tests__/tags/host.marko/effect/fn#1", ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/3"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/2"]).onclick = $scope.fn;
	}
});
const $fn = _var_resume("__tests__/tags/host.marko/var/fn#0", /*@__PURE__*/ _fill("__tests__/tags/host.marko/var/fn#0", /*@__PURE__*/ _const("fn", $fn__script)));
const $input_tag__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/tags/host.marko/setup/input_tag+input_title#2", 8, ($scope) => $dynamicTag($scope, $scope.input_tag, ($_) => ({ title: $scope.input_title })));
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__OR__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_tag__OR__input_title);
const $input = ($scope, input) => {
	$input_tag($scope, input.tag);
	$input_title($scope, input.title);
};
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template, $walks, 0, $input);
