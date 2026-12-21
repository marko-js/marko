// template.marko
const $setup = [[["Pb", "a3"]], ["a0"]];
_shells({
	a3: "a3 a1;b%;<!><!><!>",
	a: [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_user = _write_guard($scope0_reason, 0), $sg__input_user = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_await($scope0_id, "b", input.user, (user) => {
		const $scope1_id = _scope_id(), $fg__input_user = _filled_guard($scope0_reason, 0);
		$fg__input_user && _patch_write($scope1_id, "xd", user?.name, !$sg__input_user);
		$fg__input_user && _patch_write($scope1_id, "xf", user?.title, !$sg__input_user);
		const { name: $name, ...rest } = user || {};
		$fg__input_user && _patch_write($scope1_id, "xe", rest, !$sg__input_user);
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<p${_attr("title", user.title)}>${_text_mark($scope2_id, "b", user.name + ":" + Object.keys(rest).join("+"), $wg__input_user)}</p>${_el_mark($scope2_id, "a", $wg__input_user)}`);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "a6");
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "a", 1, 1, 0, 0, 1);
		$fg__input_user && _patch_render($scope1_id, "a4", "d");
		$fg__input_user && _patch_render($scope1_id, "a5", "e");
		$fg__input_user && _patch_render($scope1_id, "a6", "f");
		_subscribe($open__closures, _scope($scope1_id, {
			d: user?.name,
			e: rest,
			f: user?.title
		}), "a1");
	}, 1, 0, 1, $scope0_reason, 0);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a2", open);
	_scope($scope0_id, {
		f: open,
		g: $open__closures
	});
}, 1);
