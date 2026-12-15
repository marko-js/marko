// tags/child.marko
const $template = "<button class=child>child</button>";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1; ;<button class=child>child</button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onDo = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $fromParentFn = input.onDo;
	let [fromParent] = _action($scope0_id, "b0");
	_html(`<button class=child>child</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b1");
	$fg__input_onDo && _patch_write($scope0_id, "wg", fromParent, 1);
	_scope($scope0_id, {
		e: $fromParentFn,
		g: fromParent
	}) || $fg__input_onDo && _patch_write($scope0_id, "xe", $fromParentFn, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	["a9"],
	["d>", $setup$1]
];
_shells({
	a: [$setup, `;${((_w0) => `b%b%b b/${_w0}&D l b b b`)(" b")};${((_w0) => `<!><!><!><button class=show>show</button>${_w0}<p> </p><button class=const>const</button><button class=picked>picked</button><button class=flip>flip</button>`)($template)}`],
	a6: "a6 a13!a5; ;<button class=section>section</button>"
});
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
	}, $scope0_id, "a", 1, 0, 1, 0, 0, ["a6"], 0, 0);
	let show = false;
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "c")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "d", 0);
	child_default({ onDo: handlerA });
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "e", log.join(", "))}</p><button class=const>const</button>${_el_mark($scope0_id, "f")}<button class=picked>picked</button>${_el_mark($scope0_id, "g")}<button class=flip>flip</button>${_el_mark($scope0_id, "h")}`);
	_script($scope0_id, "a9");
	_patch_let($scope0_id, "a10", log);
	_patch_let($scope0_id, "a11", which);
	_patch_let($scope0_id, "a12", show);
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
