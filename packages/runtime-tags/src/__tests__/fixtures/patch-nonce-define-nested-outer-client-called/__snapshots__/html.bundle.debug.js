// template.marko
const $template = "<button>toggle</button><!><span> </span>";
const $walks = " b%bD l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%bD ;<button>toggle</button><!><span> </span>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Outer = { content: _content("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const Inner = { content: _content("__tests__/template.marko/content#2", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<script${_attr_nonce()}>window.fromInner = (window.fromInner || 0) + 1<\/script><p>${_text_mark($scope2_id, "#text/1", input.label, $wg__input_label, $scope0_reason, 0)}</p>`);
			$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#3");
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "2:4"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#3", $wg__input_label);
			$wg__input_label || _resume_branch($scope2_id);
		}, $scope1_id) };
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		Inner.content({});
		_patch_child_end();
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2");
	}, $scope0_id) };
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope3_id = _scope_id();
			_patch_child(1, "#childScope/0");
			Outer.content({});
			_patch_child_end();
			_scope($scope3_id, {}, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_html(`<span>${_text_mark($scope0_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 0)}</span>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#4", open);
	_scope($scope0_id, {
		input_label: input.label,
		open,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 0) && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		open: "8:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#5", "input_label");
}, 1);
