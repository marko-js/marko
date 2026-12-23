// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_codes = _write_guard($scope0_reason, 2), $wg__input_names = _write_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let users = input.users;
	_html(`<button>reverse</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(users, (user) => {
		const $scope1_id = _scope_id();
		const { id, ...details } = user;
		const { name, ...attrs } = details;
		const { title, ...others } = details;
		const { id: id2, ...rest } = user;
		const { id: $id, ...unread } = user;
		const { name: name2, ...attrs2 } = unread;
		const { id: $id2, ...read } = user;
		const { name: name3, ...attrs3 } = read;
		const { name: name4, ...attrs4 } = user;
		const { id: key, ...info } = user;
		const { name: name5, ...attrs5 } = info;
		_html(`<p${_attrs(attrs, "#p/0", $scope1_id, "p")}>${_text_mark($scope1_id, "#text/1", name)}</p>${_el_mark($scope1_id, "#p/0")}<p${_attrs(others, "#p/2", $scope1_id, "p")}>${_text_mark($scope1_id, "#text/3", title)}</p>${_el_mark($scope1_id, "#p/2")}<p${_attrs(attrs2, "#p/4", $scope1_id, "p")}>${_text_mark($scope1_id, "#text/5", name2)}</p>${_el_mark($scope1_id, "#p/4")}<p${_attrs(attrs3, "#p/6", $scope1_id, "p")}>${_text_mark($scope1_id, "#text/7", name3)} ${_text_mark($scope1_id, "#text/8", Object.keys(read).length, 2)}</p>${_el_mark($scope1_id, "#p/6")}<p${_attrs(attrs4, "#p/9", $scope1_id, "p")}>${_text_mark($scope1_id, "#text/10", name4)}</p>${_el_mark($scope1_id, "#p/9")}<p${_attrs(attrs5, "#p/11", $scope1_id, "p")}>${_text_mark($scope1_id, "#text/12", key)} ${_text_mark($scope1_id, "#text/13", name5, 2)}</p>${_el_mark($scope1_id, "#p/11")}`);
		_script($scope1_id, "__tests__/template.marko/effect/attrs5#4");
		_script($scope1_id, "__tests__/template.marko/effect/attrs4#5");
		_script($scope1_id, "__tests__/template.marko/effect/attrs3#6");
		_script($scope1_id, "__tests__/template.marko/effect/attrs2#7");
		_script($scope1_id, "__tests__/template.marko/effect/others#8");
		_script($scope1_id, "__tests__/template.marko/effect/attrs#9");
		_scope($scope1_id, {}, "__tests__/template.marko", "3:2", {
			"EventAttributes:#p/0": ["...attrs", "6:9"],
			"EventAttributes:#p/2": ["...others", "8:9"],
			"EventAttributes:#p/4": ["...attrs2", "13:9"],
			"EventAttributes:#p/6": ["...attrs3", "16:9"],
			"EventAttributes:#p/9": ["...attrs4", "20:9"],
			"EventAttributes:#p/11": ["...attrs5", "24:9"]
		});
	}, "id", $scope0_id, "#text/1");
	const place = input.place;
	const { id, ...details } = place;
	const { address: { city, ...address } } = details;
	_html(`<p${_attrs(address, "#p/2", $scope0_id, "p")}>${_text_mark($scope0_id, "#text/3", city, _write_guard($scope0_reason, 1))}</p>${_el_mark($scope0_id, "#p/2")}`);
	_for_of(input.codes, ([first, ...others]) => {
		const $scope2_id = _scope_id();
		const [second, ...unread] = others;
		const [third, ...rest] = unread;
		_html(`<p>${_text_mark($scope2_id, "#text/0", first, $wg__input_codes)} ${_text_mark($scope2_id, "#text/1", third, $wg__input_codes * 2)} ${_text_mark($scope2_id, "#text/2", rest.join(), $wg__input_codes * 2)}</p>`);
		_write_if($scope0_reason, 2) && _scope($scope2_id, {}, "__tests__/template.marko", "32:2");
	}, 0, $scope0_id, "#text/4", $wg__input_codes, $wg__input_codes, 0, 0, 1);
	const pet = input.pet;
	const { id: petId, ...petDetails } = pet;
	const { ...petCopy } = petDetails;
	_html("<p");
	_attrs_content(petCopy, "#p/5", $scope0_id, "p");
	const names = input.names;
	const [skipped, ...unreadNames] = names;
	const [next, ...later] = unreadNames;
	const { id: id3, ...found } = input.users.find(({ id }) => id === "b");
	const { name: name6, ...attrs6 } = found;
	_html(`</p>${_el_mark($scope0_id, "#p/5")}<p>${_text_mark($scope0_id, "#text/6", next, $wg__input_names)} ${_text_mark($scope0_id, "#text/7", later.join(), $wg__input_names * 2)}</p><p${_attrs(attrs6, "#p/8", $scope0_id, "p")}>${_text_mark($scope0_id, "#text/9", name6, _write_guard($scope0_reason, 0))}</p>${_el_mark($scope0_id, "#p/8")}`);
	_script($scope0_id, "__tests__/template.marko/effect/attrs6#0");
	_script($scope0_id, "__tests__/template.marko/effect/petCopy#1");
	_script($scope0_id, "__tests__/template.marko/effect/address#2");
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_scope($scope0_id, { users }, "__tests__/template.marko", 0, {
		users: "1:6",
		"EventAttributes:#p/2": ["...address", "30:7"],
		"EventAttributes:#p/5": ["...petCopy", "41:7"],
		"EventAttributes:#p/8": ["...attrs6", "50:7"]
	});
}, 1);
