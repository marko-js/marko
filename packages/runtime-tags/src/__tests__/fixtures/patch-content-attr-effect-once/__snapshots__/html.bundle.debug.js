// tags/host.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = [[], ["__tests__/tags/host.marko/effect/extra#0"]];
_shells({
	"__tests__/tags/host.marko/content#1": "__tests__/tags/host.marko/content#1 !__tests__/tags/host.marko/effect#2",
	"__tests__/tags/host.marko": "__tests__/tags/host.marko !__tests__/tags/host.marko/effect/extra#0; ;<div></div>"
});
var host_default = _template("__tests__/tags/host.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const extra = { content: _content_resume("__tests__/tags/host.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 0)}</em>`);
		_script($scope1_id, "__tests__/tags/host.marko/effect#2", $wg__input_label);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/host.marko/subscribe/input_label#3", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/host.marko", "1:2"), $cg__input_label && "__tests__/tags/host.marko/subscribe/input_label#3", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<div>");
	_attr_content("#div/0", $scope0_id, extra, 0, 1, 0, 0);
	_html("</div>");
	_script($scope0_id, "__tests__/tags/host.marko/effect/extra#0", 0);
	_patch_write($scope0_id, "PatchWrite:extra", extra, 1);
	_scope($scope0_id, {
		input_label: input.label,
		extra,
		"ClosureScopes:input_label/5": _write_if($scope0_reason, 0) && $input_label__closures
	}, "__tests__/tags/host.marko", 0, {
		input_label: ["input.label"],
		extra: "1:9"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/host.marko/subscribers/input_label#4", "input_label");
});

// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button>toggle</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			host_default({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#2");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_label && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#2", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#1", show);
	_scope($scope0_id, {
		input_label: input.label,
		show
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		show: "1:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
