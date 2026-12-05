// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $fromParentFn = input.onDo;
	let [fromParent] = _action($scope0_id, "__tests__/tags/child.marko_0_$pattern#5/action");
	_html(`<button class=child>child</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko_0");
	_scope($scope0_id, {
		$fromParentFn,
		fromParent
	}, "__tests__/tags/child.marko", 0, {
		$fromParentFn: 0,
		fromParent: "4:10"
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let log = [];
	let which = true;
	const handlerA = _resume_scoped((x) => {
		log = [...log, `a ${x}`];
	}, "__tests__/template.marko_0/handlerA", $scope0_id);
	const handlerB = _resume_scoped((x) => {
		log = [...log, `b ${x}`];
	}, "__tests__/template.marko_0/handlerB", $scope0_id);
	let [fromConst] = _action($scope0_id, "__tests__/template.marko_0_$pattern#13/action");
	const $pickedFn = which ? handlerA : handlerB;
	let [picked] = _action($scope0_id, "__tests__/template.marko_0_$pattern2#16/action");
	_if(() => {
		if (true) {
			const $scope2_id = _scope_id();
			let [fromParentSection] = _action($scope2_id, "__tests__/template.marko_2_$pattern3#1/action");
			_html(`<button class=section>section</button>${_el_mark($scope2_id, "#button/0")}`);
			_script($scope2_id, "__tests__/template.marko_2");
			_scope($scope2_id, {
				fromParentSection,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "7:2", { fromParentSection: "8:12" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 0, 0, 0, 1);
	let show = false;
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			let [created] = _action($scope1_id, "__tests__/template.marko_1_$pattern4#1/action");
			_html(`<button class=created>created</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/template.marko_1");
			_scope($scope1_id, { created }, "__tests__/template.marko", "12:2", { created: "13:12" });
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "#button/2")}`);
	const $childScope = _peek_scope_id();
	child_default({ onDo: handlerA });
	_html(`<p>${_text_mark($scope0_id, "#text/4", log.join(", "))}</p><button class=const>const</button>${_el_mark($scope0_id, "#button/5")}<button class=picked>picked</button>${_el_mark($scope0_id, "#button/6")}<button class=flip>flip</button>${_el_mark($scope0_id, "#button/7")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		log,
		which,
		handlerA,
		handlerB,
		fromConst,
		$pickedFn,
		picked,
		"#childScope/3": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		log: "1:6",
		which: "2:6",
		handlerA: "3:8",
		handlerB: "4:8",
		fromConst: "5:10",
		$pickedFn: 0,
		picked: "6:10"
	});
}, 1);
