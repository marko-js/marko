// tags/probe.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $seen = _let("seen/6", ($scope) => _text($scope["#text/0"], $scope.seen));
function $setup$1($scope) {
	$seen($scope, "");
}
const $input_opts__OR__input_label__script = _script_patch(_filled_id("__tests__/tags/probe.marko/effect/input_opts+input_label#0 input_opts input_label"), ($scope) => $seen($scope, $scope.input_opts.describe($scope.input_label)));
const $input_opts__OR__input_label = /*@__PURE__*/ _or_setup("__tests__/tags/probe.marko/setup/input_opts+input_label#1", 5, $input_opts__OR__input_label__script);
const $input_opts = /*@__PURE__*/ _const("input_opts", $input_opts__OR__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_opts__OR__input_label);
const $input$1 = ($scope, input) => {
	$input_opts($scope, input.opts);
	$input_label$1($scope, input.label);
};
var probe_default = /*@__PURE__*/ _template("__tests__/tags/probe.marko", $template$1, "D l", $setup$1, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_opts($scope["#childScope/0"], {
		kind: "x",
		describe: $opts
	});
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
function $opts(label) {
	return `${label}!`;
}
_resumed["__tests__/template.marko/fn/$opts#0"] = $opts;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
