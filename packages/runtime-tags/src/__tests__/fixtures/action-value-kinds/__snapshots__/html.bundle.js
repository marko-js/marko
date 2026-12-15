// tags/child.marko
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $fromParentFn = input.onDo;
	let [fromParent] = _action($scope0_id, "b0");
	_html(`<button class=child>child</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b1");
	_scope($scope0_id, {
		e: $fromParentFn,
		g: fromParent
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let log = [];
	let which = true;
	const handlerA = _resume_scoped((x) => {
		log = [...log, `a ${x}`];
	}, "a0", $scope0_id);
	const handlerB = _resume_scoped((x) => {
		log = [...log, `b ${x}`];
	}, "a1", $scope0_id);
	let [fromConst] = _action($scope0_id, "a2");
	const $pickedFn = handlerA;
	let [picked] = _action($scope0_id, "a3");
	_if(() => {
		{
			const $scope2_id = _scope_id();
			let [fromParentSection] = _action($scope2_id, "a4");
			_html(`<button class=section>section</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "a5");
			_scope($scope2_id, {
				c: fromParentSection,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, 0, 0, 0, 1);
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "c")}`);
	const $childScope = _peek_scope_id();
	child_default({ onDo: handlerA });
	_html(`<p>${_text_mark($scope0_id, "e", log.join(", "))}</p><button class=const>const</button>${_el_mark($scope0_id, "f")}<button class=picked>picked</button>${_el_mark($scope0_id, "g")}<button class=flip>flip</button>${_el_mark($scope0_id, "h")}`);
	_script($scope0_id, "a8");
	_scope($scope0_id, {
		i: log,
		j: which,
		k: handlerA,
		l: handlerB,
		o: fromConst,
		p: $pickedFn,
		r: picked,
		d: _existing_scope($childScope)
	});
}, 1);
