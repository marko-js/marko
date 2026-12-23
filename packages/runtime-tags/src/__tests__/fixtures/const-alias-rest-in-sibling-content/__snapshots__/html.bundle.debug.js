// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_users = _write_guard($scope0_reason, 0), $wi__input_users = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.users, (user) => {
		const $scope1_id = _scope_id();
		const $for_content__user_name__closures = new Set();
		const $for_content__cardAttrs__closures = new Set();
		let editing = true;
		_html(`<button>toggle</button>${_el_mark($scope1_id, "#button/0")}`);
		const { name: $name, ...attrs } = user || {};
		_if(() => {
			if (editing) {
				const $scope2_id = _scope_id();
				_html(`<input${_attr_input_value($scope2_id, "#input/0", user.name)}>${_el_mark($scope2_id, "#input/0", $wg__input_users)}`);
				_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
				return 0;
			} else {
				const $scope3_id = _scope_id();
				_html(`<p${_attrs(attrs, "#p/0", $scope3_id, "p")}>${_text_mark($scope3_id, "#text/1", user.name, $wg__input_users)}</p>${_el_mark($scope3_id, "#p/0")}`);
				_script($scope3_id, "__tests__/template.marko/effect/attrs#1");
				_scope($scope3_id, {}, "__tests__/template.marko", "7:4", { "EventAttributes:#p/0": ["...attrs", "9:11"] });
				return 1;
			}
		}, $scope1_id, "#text/1", 1, 1, 0, 0, 1);
		const { name: $name2, ...cardAttrs } = user || {};
		const Card = { content: _content("__tests__/template.marko/content#2", () => {
			const $scope4_id = _scope_id();
			const $scope4_reason = _scope_reason();
			_html(`<b${_attrs(cardAttrs, "#b/0", $scope4_id, "b")}>${_text_mark($scope4_id, "#text/1", user.name, $wg__input_users)}</b>${_el_mark($scope4_id, "#b/0")}`);
			_script($scope4_id, "__tests__/template.marko/effect/cardAttrs#3");
			_subscribe($wi__input_users && $for_content__cardAttrs__closures, _subscribe($wi__input_users && $for_content__user_name__closures, _scope($scope4_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "11:4", { "EventAttributes:#b/0": ["...cardAttrs", "13:11"] }), "__tests__/template.marko/subscribe/user_name#4"), "__tests__/template.marko/subscribe/cardAttrs#5");
		}, $scope1_id) };
		_if(() => {
			if (editing) {
				const $scope5_id = _scope_id();
				Card.content({});
				_scope($scope5_id, {}, "__tests__/template.marko", "15:4");
				return 0;
			}
		}, $scope1_id, "#text/2", 1, 1, 0, 0, 1);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_scope($scope1_id, {
			user_name: user?.name,
			editing,
			attrs,
			cardAttrs,
			"ClosureScopes:user_name/9": $wi__input_users && $for_content__user_name__closures,
			"ClosureScopes:cardAttrs/11": $wi__input_users && $for_content__cardAttrs__closures
		}, "__tests__/template.marko", "1:2", {
			user_name: ["user.name", "1:6"],
			editing: "2:8",
			attrs: "8:23",
			cardAttrs: "12:23"
		});
	}, 0, $scope0_id, "#text/0", $wg__input_users, $wg__input_users);
	$wi__input_users && _scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
