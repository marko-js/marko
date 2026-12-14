// tags/card.marko
const $Row_content__walks = "D l";
const $Row_content__template = "<p> </p>";
const $template$1 = $Row_content__template;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks);
const $setup$1 = [["#childScope/0>"]];
_shells({ "__tests__/tags/card.marko": `__tests__/tags/card.marko #childScope/0>;${((_w0) => `/${_w0}&`)($Row_content__walks)};${$Row_content__template}` });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_prefix = _updates_from($scope0_reason, 0), $wi__input_prefix = _write_if($scope0_reason, 0), $ui__input_first = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_prefix__closures = new Set();
	const Row = { content: _content("__tests__/tags/card.marko_1*content", ({ label }) => {
		const $scope1_id = _scope_id(), $ui__input_prefix = _unfilled_if($scope0_reason, 0);
		const $scope1_reason = _scope_reason(), $uf__label = _updates_from($scope1_reason, 0), $fg__label = _filled_guard($scope1_reason, 0);
		let text = `${input.prefix} ${label}`;
		_html(`<p>${_text_mark($scope1_id, "#text/0", text, 1, (($uf__input_prefix | $uf__label) & 1) << 1, 0)}</p>`);
		_unfilled_if(($uf__input_prefix | $uf__label) << 1, 0) && _client_guard($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/card.marko_1_input_prefix#0:3/subscribe");
		_patch_render($scope1_id, "__tests__/tags/card.marko_1_input_prefix#0:3_label#3/setup", ((_filled_guard($scope0_reason, 0) ? " ^input_prefix" : "") + ($fg__label ? " label" : "")).slice(1), ($uf__input_prefix | $uf__label) << 1, 0);
		_subscribe(_unfilled_if(($uf__input_prefix | $uf__label) << 1, 0) && $wi__input_prefix && $input_prefix__closures, _scope($scope1_id, {
			label: $wi__input_prefix && ($ui__input_prefix || _unfilled_if($scope1_reason, 0)) && label,
			_: ($wi__input_prefix || _write_if($scope1_reason, 0)) && _scope_with_id($scope0_id)
		}, "__tests__/tags/card.marko", "1:2", { label: "1:15" }), _client_guard(($uf__input_prefix | $uf__label) << 1, 0) && "__tests__/tags/card.marko_1_input_prefix#0:3/subscribe") || $fg__label && $ui__input_prefix && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !_server_guard($scope1_reason, 0));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Row.content({ label: input.first });
	_patch_child_end();
	_scope($scope0_id, {
		input_prefix: _write_if($scope0_reason, 1) && ($ui__input_first || _unfilled_if($scope0_reason, 0)) && input.prefix,
		"ClosureScopes:input_prefix/5": $wi__input_prefix && $input_prefix__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/card.marko", 0, { input_prefix: ["input.prefix"] }) || _filled_guard($scope0_reason, 0) && $ui__input_first && _patch_write($scope0_id, "PatchMarkedWrite:input_prefix", input.prefix, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; D l%;<button> </button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_first#0:7/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_prefix = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let first = "x";
	_html(`<button>${_text_mark($scope0_id, "#text/1", first)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(8 | _updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			card_default({
				prefix: input.prefix,
				first
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_prefix#0:6/setup");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_prefix && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_prefix#0:6/setup", "input_prefix");
	_patch_let($scope0_id, "__tests__/template.marko_0_first#7/fill", first);
	_scope($scope0_id, {
		input_prefix: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.prefix,
		first
	}, "__tests__/template.marko", 0, {
		input_prefix: ["input.prefix"],
		first: "1:6"
	}) || $fg__input_prefix && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_prefix", input.prefix, !_server_guard($scope0_reason, 1));
}, 1);
