// tags/panel.marko
const $template$2 = "<section> </section>";
const $setup$2 = [[]];
_shells({ c: "c;D ;<section> </section>" });
var panel_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section>${_text_mark($scope0_id, "a", input.data.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</section>`);
	_scope($scope0_id, {});
});

// tags/card.marko
const $template$1 = "<div> </div>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<div> </div>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "a", input.user.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</div>`);
	_scope($scope0_id, {});
});

// tags/toggle.marko
const $template = "<button> </button>";
const $walks = " D l";
const $setup = [[], ["d0"]];
_shells({ d: "d !d0; D ;<button> </button>" });
var toggle_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_user_bio = _filled_guard($scope0_reason, 0), $fg__input_user_name = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>${_text_mark($scope0_id, "b", input.user.name)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "d0");
	(!_client_guard($scope0_reason, 0) || !_client_guard($scope0_reason, 1)) && _patch_render($scope0_id, "d1", (($fg__input_user_bio ? " f" : "") + ($fg__input_user_name ? " g" : "")).slice(1));
	_patch_let($scope0_id, "d2", open);
	_scope($scope0_id, {
		f: input.user?.bio,
		g: input.user?.name,
		h: open
	}) || ($fg__input_user_bio && _patch_write($scope0_id, "xf", input.user?.bio, !_server_guard($scope0_reason, 0)), $fg__input_user_name && _patch_write($scope0_id, "xg", input.user?.name, !_server_guard($scope0_reason, 1)));
});

// template.marko
_shells({
	a: "a !a7; D l%b%;<button class=inc> </button><!><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template$2}`],
	a3: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template$1}`],
	a4: [[
		[],
		[],
		["a>", $setup$1],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)("D l", $walks)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$1, $template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_other = _updates_from($scope0_reason, 5), $ui__input_admin = _unfilled_if($scope0_reason, 1), $wi__input_admin = _write_if($scope0_reason, 1), $ui__input_more = _unfilled_if($scope0_reason, 4), $wi__input_more = _write_if($scope0_reason, 4), $fg__input_adminData = _filled_guard($scope0_reason, 2), $fg__input_user = _filled_guard($scope0_reason, 3), $cg__input_admin = _client_guard($scope0_reason, 1), $fg__input_other = _filled_guard($scope0_reason, 5), $fg__input_props_user = _filled_guard($scope0_reason, 6), $cg__input_more = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.admin) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			panel_default({ data: input.adminData });
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
			const $childScope2 = _peek_scope_id($scope2_id, "a", 0);
			card_default({ user: input.user });
			_patch_child_end();
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "a1");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope2)
			});
			return 1;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2", "a3"], $scope0_reason, 1);
	_if(() => {
		if (input.more) {
			const $scope3_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 6) << 1);
			const $childScope3 = _peek_scope_id($scope3_id, "a", 1);
			card_default(input.props);
			_patch_child_end();
			_set_scope_reason($uf__input_other << 1 | $uf__input_other << 3);
			const $childScope4 = _peek_scope_id($scope3_id, "b", 2);
			toggle_default({ user: input.other });
			_patch_child_end();
			_client_guard($scope0_reason, 5) && _patch_render($scope3_id, "a5");
			_client_guard($scope0_reason, 6) && _patch_render($scope3_id, "a6");
			_scope($scope3_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope3),
				b: _existing_scope($childScope4)
			});
			return 0;
		}
	}, $scope0_id, "d", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["a4"], $scope0_reason, 4);
	_script($scope0_id, "a7");
	$fg__input_adminData && $cg__input_admin && _patch_render($scope0_id, "a0", "h");
	$fg__input_user && $cg__input_admin && _patch_render($scope0_id, "a1", "i");
	$fg__input_other && $cg__input_more && _patch_render($scope0_id, "a5", "l");
	$fg__input_props_user && $cg__input_more && _patch_render($scope0_id, "a6", "n");
	_patch_let($scope0_id, "a8", n);
	_scope($scope0_id, {
		h: $wi__input_admin && ($ui__input_admin || _unfilled_if($scope0_reason, 2)) && input.adminData,
		i: $wi__input_admin && ($ui__input_admin || _unfilled_if($scope0_reason, 3)) && input.user,
		l: $wi__input_more && ($ui__input_more || _unfilled_if($scope0_reason, 5)) && input.other,
		m: n,
		n: $wi__input_more && ($ui__input_more || _unfilled_if($scope0_reason, 6)) && input.props?.user
	}) || ($fg__input_adminData && $ui__input_admin && _patch_write($scope0_id, "xh", input.adminData, !_server_guard($scope0_reason, 2)), $fg__input_user && $ui__input_admin && _patch_write($scope0_id, "xi", input.user, !_server_guard($scope0_reason, 3)), $fg__input_other && $ui__input_more && _patch_write($scope0_id, "xl", input.other, !_server_guard($scope0_reason, 5)), $fg__input_props_user && $ui__input_more && _patch_write($scope0_id, "xn", input.props?.user, !_server_guard($scope0_reason, 6)));
}, 1);
