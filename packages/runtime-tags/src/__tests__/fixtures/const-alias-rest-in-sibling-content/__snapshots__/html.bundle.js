// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_users = _write_guard($scope0_reason, 0), $wi__input_users = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.users, (user) => {
		const $scope1_id = _scope_id();
		const $for_content__user_name__closures = /* @__PURE__ */ new Set();
		const $for_content__cardAttrs__closures = /* @__PURE__ */ new Set();
		let editing = true;
		_html(`<button>toggle</button>${_el_mark($scope1_id, "a")}`);
		const { name: $name, ...attrs } = user || {};
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<input${_attr_input_value($scope2_id, "a", user.name)}>${_el_mark($scope2_id, "a", $wg__input_users)}`);
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "b", 1, 1, 0, 0, 1);
		const { name: $name2, ...cardAttrs } = user || {};
		const Card = { content: _content("a2", () => {
			const $scope4_id = _scope_id();
			_scope_reason();
			_html(`<b${_attrs(cardAttrs, "a", $scope4_id, "b")}>${_text_mark($scope4_id, "b", user.name, $wg__input_users)}</b>${_el_mark($scope4_id, "a")}`);
			_script($scope4_id, "a3");
			_subscribe($wi__input_users && $for_content__cardAttrs__closures, _subscribe($wi__input_users && $for_content__user_name__closures, _scope($scope4_id, { _: _scope_with_id($scope1_id) }), "a4"), "a5");
		}, $scope1_id) };
		_if(() => {
			{
				const $scope5_id = _scope_id();
				Card.content({});
				_scope($scope5_id, {});
				return 0;
			}
		}, $scope1_id, "c", 1, 1, 0, 0, 1);
		_script($scope1_id, "a0");
		_scope($scope1_id, {
			f: user?.name,
			g: editing,
			h: attrs,
			i: cardAttrs,
			j: $wi__input_users && $for_content__user_name__closures,
			l: $wi__input_users && $for_content__cardAttrs__closures
		});
	}, 0, $scope0_id, "a", $wg__input_users, $wg__input_users);
	$wi__input_users && _scope($scope0_id, {});
}, 1);
