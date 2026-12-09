// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>toggle</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_inner = _write_guard($scope0_reason, 1), $wi__input_inner = _write_if($scope0_reason, 1), $cg__input_inner = _client_guard($scope0_reason, 1), $wg__input_outer = _write_guard($scope0_reason, 0), $fg__input_outer = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_inner__closures = new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.outer, (a) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", a, $wg__input_outer)}</b>`);
				_await($scope2_id, "#text/1", input.inner, (n) => {
					const $scope3_id = _scope_id();
					_html(`<em>${_text_mark($scope3_id, "#text/0", n, $wg__input_inner)}</em>`);
					$wi__input_inner && _scope($scope3_id, {}, "__tests__/template.marko", "6:6");
				}, $wg__input_inner, 1, 0, 0, $scope0_reason, 1);
				$cg__input_inner && _patch_render($scope2_id, "__tests__/template.marko_2_input_inner#0:5/subscribe");
				_subscribe($wi__input_inner && $input_inner__closures, _scope($scope2_id, {}, "__tests__/template.marko", "4:4"), $cg__input_inner && "__tests__/template.marko_2_input_inner#0:5/subscribe", $wg__input_outer);
				$wg__input_outer || $wg__input_inner && _resume_branch($scope2_id);
			}, void 0, 1, 0, 0, $scope0_reason, 0);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_outer#0:4/setup");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_outer && _patch_render($scope0_id, "__tests__/template.marko_1_input_outer#0:4/setup", "input_outer");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#6/fill", open);
	_scope($scope0_id, {
		input_outer: input.outer,
		input_inner: input.inner,
		open,
		"ClosureScopes:input_inner/8": $wi__input_inner && $input_inner__closures
	}, "__tests__/template.marko", 0, {
		input_outer: ["input.outer"],
		input_inner: ["input.inner"],
		open: "1:6"
	}) || ($fg__input_outer && _patch_write($scope0_id, "PatchMarkedWrite:input_outer", input.outer, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_inner#5/subscribers", "input_inner"));
}, 1);
