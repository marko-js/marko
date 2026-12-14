// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>t</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_outer = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_outer__closures;
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			$input_outer__closures ||= new Set();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", input.outer, (a) => {
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "#text/0", input.label, $wg__input_label)}</span>`);
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "__tests__/template.marko_3_input_label#0:5/subscribe");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, {}, "__tests__/template.marko", "5:6"), "__tests__/template.marko_3_input_label#0:5/subscribe", $wg__input_label);
				}, void 0, 1, 0, 0, $scope0_reason, 0);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko_2_input_outer#0:4/subscribe");
				_subscribe($wi__input_outer && $input_outer__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4"), "__tests__/template.marko_2_input_outer#0:4/subscribe", 0);
				_write_guard($scope0_reason, 0) && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/template.marko_4*content");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#6/fill", open);
	_scope($scope0_id, {
		input_outer: input.outer,
		input_label: input.label,
		open,
		"ClosureScopes:input_label/8": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_outer/7": $wi__input_outer && $input_outer__closures
	}, "__tests__/template.marko", 0, {
		input_outer: ["input.outer"],
		input_label: ["input.label"],
		open: "1:6"
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_outer", input.outer, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_outer#4/subscribers", "input_outer"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#5/subscribers", "input_label"));
}, 1);
