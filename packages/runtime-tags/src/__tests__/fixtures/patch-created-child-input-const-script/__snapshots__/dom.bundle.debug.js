// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = $if_content__input_label;
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/probe.marko
const $template = "<pre></pre><p>probe</p>";
const $walks = " c";
const $setup = ($_) => {};
const $opts = ($scope, opts) => {
	$opts_items($scope, opts.items);
	$opts_label($scope, opts.label);
};
const $opts_items = /*@__PURE__*/ _const("opts_items");
const $opts_label = /*@__PURE__*/ _const("opts_label");
const $input_label__OR__opts_items__OR__opts_label__script = _script_patch(_filled_id("__tests__/tags/probe.marko/effect/input_label+opts_items+opts_label#0 input_label opts_items opts_label"), ($scope) => {
	$scope.opts_items.push("x");
	document.body.dataset.seen = $scope.opts_label + ":" + $scope.input_label;
	_debug_el_read($scope["#pre/0"]).textContent += "run:" + $scope.opts_items.length + ";";
});
const $input_label__OR__opts_items__OR__opts_label = $input_label__OR__opts_items__OR__opts_label__script;
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$opts($scope, {
		label: $scope.input_label,
		items: []
	});
	$input_label__OR__opts_items__OR__opts_label($scope);
});
const $input = ($scope, input) => $input_label($scope, input.label);
var probe_default = /*@__PURE__*/ _template("__tests__/tags/probe.marko", $template, " c", 0, $input);
